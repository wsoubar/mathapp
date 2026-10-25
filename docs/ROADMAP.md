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
- [ ] 13º salário — módulo aritmético genérico implementado; elegibilidade, avos, incidências e regras legais aguardam verificação oficial.
- [ ] Férias e abono pecuniário — módulo parametrizado implementado; direitos, limites e divisores aguardam verificação oficial.
- [ ] Salário líquido (INSS e IRRF) — motor genérico implementado; tabelas oficiais não foram embutidas e precisam ser verificadas/versionadas.
- [ ] Horas extras — cálculo parametrizado implementado; adicional aplicável e reflexos dependem de fonte e convenção confirmadas.
- [ ] FGTS e multa rescisória — depósito parametrizado implementado; taxa legal, saldo acumulado e multa permanecem sem validação.
**Aceite:** cinco módulos aritméticos e testes foram criados, mas a fase permanece incompleta: fontes oficiais e parâmetros vigentes não puderam ser acessados (HTTP 403 do proxy). Módulos não estão publicados em páginas. Revisão jurídica/contábil também continua necessária. Ver `LEGAL_RULES_STATUS.md`.

## Fase 4 — Avançadas (semanas 10–11)
- [ ] Rescisão CLT — agregador genérico de rubricas informadas implementado; regras e modalidades legais aguardam fonte oficial.
- [ ] Seguro-desemprego — motor genérico parametrizado implementado; elegibilidade e tabelas oficiais aguardam verificação.
- [ ] Imposto de Renda — motor anual genérico implementado, separado de IRRF; depende das tabelas e delimitação oficial do ano-calendário/exercício.
**Aceite:** fase iniciada conforme solicitação. Os motores genéricos estão implementados e testados, mas não são calculadoras legais validadas nem têm páginas públicas; acesso às fontes oficiais, parâmetros anuais/vigentes e revisão especializada seguem pendentes. Ver `LEGAL_RULES_STATUS.md`.

## Fase 5 — Qualidade e publicação (semana 12)
- [x] Auditoria automatizada WCAG A/AA nas páginas públicas, revisão visual em 390/768/1440 px e correções de contraste/overflow; páginas pré-renderizadas sem mídia externa pesada.
- [x] SEO básico, sitemap, robots, canonical configurável e metadados por página.
- [x] Impressão do resultado para salvar localmente em PDF, sem envio dos dados a serviço externo.
- [x] Testes E2E e regressão da homepage, seis calculadoras, validação/reset, PDF e sitemap/robots.
- [ ] Revisão de parâmetros legais e fontes oficiais (adiada a pedido do usuário; acesso da rede ainda exige publicação da configuração).
- [ ] Deploy e monitoramento sem coleta desnecessária de dados — pendente de destino/domínio e projeto de hospedagem configurados.
**Aceite:** verificação técnica local concluída; a fase permanece incompleta até validar as regras legais após a revisão adiada e configurar/publicar em hospedagem com monitoramento.

## Regras de gestão
Não iniciar fase seguinte sem revisar a anterior. Separar funcionalidade concluída de regra legal validada. Mudanças de escopo devem atualizar este roadmap.
