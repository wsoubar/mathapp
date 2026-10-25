# Roadmap — MathApp

## Estratégia
14 calculadoras em quatro etapas funcionais mais uma etapa final de qualidade. Prazo **indicativo** de 12 semanas para um desenvolvedor experiente com dedicação consistente; revisar após cada marco. MVP = primeira versão utilizável com seis calculadoras.

## Fase 1 — Fundação (semanas 1–2)
- [x] Inicializar Next.js, TypeScript strict e Tailwind.
- [x] Configurar shadcn/ui (aliases e utilitário local), formulários, Zod, decimal.js, date-fns, Recharts.
- [x] Criar design system de `VISUAL_DESIGN.md`, homepage, categorias, busca e layout responsivo.
- [ ] Criar componentes de formulários, resultados, erros e memória de cálculo.
- [x] Configurar Vitest, Playwright, lint, typecheck, CI e SEO básico. E2E Playwright rodado e aprovado em 2026-10-25 após instalar Chromium localmente.
- [x] Criar README e manter documentação atualizada.
**Aceite:** homepage navegável; build e verificações passam; sem cálculos jurídicos inventados.

## Fase 2 — MVP (semanas 3–5)
- [x] Porcentagem.
- [x] Diferença entre datas.
- [x] Juros compostos (capital inicial, taxa, prazo; explicitar aportes se incluídos).
- [x] Gasolina x etanol (comparação baseada em preços e eficiência informados).
- [x] Financiamento (SAC e Price, taxas e premissas claras).
- [x] Rendimento de investimentos (cenários e tributos somente quando suportados).
**Aceite:** seis páginas publicáveis, cálculos puros, validação, memória de cálculo e testes de borda. Implementado; lint, typecheck, 25 testes unitários, build e respostas HTTP das seis páginas passaram. E2E foi executado em 2026-10-25 e aprovado; o bloqueio anterior para baixar Chromium foi resolvido neste ambiente.

## Fase 3 — Núcleo trabalhista (semanas 6–9)
- [ ] 13º salário — regra versionada e estimativa implementadas para remuneração fixa com vínculo ativo até dezembro; exceções e revisão especializada pendentes.
- [ ] Férias e abono pecuniário — faixas legais, limite de abono e estimativa bruta implementados para período completo e remuneração fixa; exceções e revisão especializada pendentes.
- [ ] Salário líquido (INSS e IRRF) — tabelas oficiais 2026 versionadas e motor mensal limitado implementados; categorias e situações especiais e revisão especializada pendentes.
- [ ] Horas extras — adicional mínimo oficial de 50% implementado; divisor informado, transição da EC 141/2026, convenções e reflexos fora da implementação atual.
- [ ] FGTS e multa rescisória — taxas versionadas por categoria e multa parametrizada por saldo atualizado informado; validação de rubricas e revisão especializada pendentes.
**Aceite:** fontes oficiais consultadas e registradas; cinco motores limitados, rotas e testes implementados. Lint, typecheck, testes unitários, build e E2E passaram. As rotas ainda estão `noindex` e fora do sitemap. A fase permanece incompleta até cobrir as transições/exceções restantes e obter revisão jurídica/contábil independente. Ver `LEGAL_RULES_STATUS.md`.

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
