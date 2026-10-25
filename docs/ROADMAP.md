# Roadmap — MathApp

## Estratégia
14 calculadoras em quatro etapas funcionais mais uma etapa final de qualidade. Prazo **indicativo** de 12 semanas para um desenvolvedor experiente com dedicação consistente; revisar após cada marco. MVP = primeira versão utilizável com seis calculadoras.

## Fase 1 — Fundação (semanas 1–2)
- [x] Inicializar Next.js, TypeScript strict e Tailwind.
- [x] Configurar shadcn/ui (aliases e utilitário local), formulários, Zod, decimal.js, date-fns, Recharts.
- [x] Criar design system de `VISUAL_DESIGN.md`, homepage, categorias, busca e layout responsivo.
- [ ] Criar componentes de formulários, resultados, erros e memória de cálculo.
- [x] Configurar Vitest, Playwright, lint, typecheck, CI e SEO básico. E2E Playwright configurado; execução local pendente de navegador por bloqueio de rede ao baixar Chromium.
- [x] Criar README e manter documentação atualizada.
**Aceite:** homepage navegável; build e verificações passam; sem cálculos jurídicos inventados.

## Fase 2 — MVP (semanas 3–5)
- [x] Porcentagem.
- [x] Diferença entre datas.
- [x] Juros compostos (capital inicial, taxa, prazo; explicitar aportes se incluídos).
- [x] Gasolina x etanol (comparação baseada em preços e eficiência informados).
- [x] Financiamento (SAC e Price, taxas e premissas claras).
- [x] Rendimento de investimentos (cenários e tributos somente quando suportados).
**Aceite:** seis páginas publicáveis, cálculos puros, validação, memória de cálculo e testes de borda. Implementado; lint, typecheck, 25 testes unitários, build e respostas HTTP das seis páginas passaram. A inspeção visual automatizada ficou pendente porque o proxy bloqueou o download do Chromium para Playwright.

## Fase 3 — Núcleo trabalhista (semanas 6–9)
- [ ] 13º salário.
- [ ] Férias e abono pecuniário.
- [ ] Salário líquido (INSS e IRRF).
- [ ] Horas extras.
- [ ] FGTS e multa rescisória.
**Aceite:** cinco módulos reutilizáveis, competência/vigência explícitas, fontes oficiais verificadas e testes de cenários. Publicação condicionada à validação jurídica/contábil.

## Fase 4 — Avançadas (semanas 10–11)
- [ ] Rescisão CLT, reutilizando férias, 13º, FGTS e descontos; contemplar modalidades suportadas.
- [ ] Seguro-desemprego (estimativa), com regras e limites da competência.
- [ ] Imposto de Renda (estimativa anual de pessoa física; delimitar ano-calendário/exercício e exclusões).
**Aceite:** 14 calculadoras implementadas; restrições e casos não suportados documentados.

## Fase 5 — Qualidade e publicação (semana 12)
- [ ] Auditoria de acessibilidade, mobile e desempenho.
- [ ] SEO, sitemap, metadados e conteúdo explicativo.
- [ ] Exportação de resultados em PDF (sem incluir dados além dos necessários).
- [ ] Testes E2E e regressão; revisão de parâmetros legais e fontes.
- [ ] Deploy e monitoramento sem coleta desnecessária de dados.
**Aceite:** versão 1.0 pronta, documentação e limitações públicas.

## Regras de gestão
Não iniciar fase seguinte sem revisar a anterior. Separar funcionalidade concluída de regra legal validada. Mudanças de escopo devem atualizar este roadmap.
