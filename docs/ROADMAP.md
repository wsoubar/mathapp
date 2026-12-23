# Roadmap — MathApp

## Estratégia
14 calculadoras em quatro etapas funcionais mais uma etapa final de qualidade. Prazo **indicativo** de 12 semanas para um desenvolvedor experiente com dedicação consistente; revisar após cada marco. MVP = primeira versão utilizável com seis calculadoras.

## Fase 1 — Fundação (semanas 1–2)
- [x] Inicializar Next.js, TypeScript strict e Tailwind.
- [x] Configurar shadcn/ui (aliases e utilitário local), formulários, Zod, decimal.js, date-fns, Recharts.
- [x] Criar design system de `VISUAL_DESIGN.md`, homepage, categorias, busca e layout responsivo.
- [x] Criar componentes compartilhados básicos de formulários, resultados, erros e memória de cálculo (`src/components/calculator/`).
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
- [ ] Rescisão CLT — estimativa limitada para dispensa sem justa causa de mensalista com salário fixo; inclui saldo salarial, 13º proporcional, férias e multa sobre saldo FGTS atualizado informado.
- [ ] Seguro-desemprego — estimativa limitada da modalidade formal, com faixas e critérios gerais oficiais de 2026; não decide elegibilidade/concessão.
- [ ] IRPF anual — estimativa limitada do ano-calendário 2026 (exercício 2027), separada do IRRF mensal, com dedução simplificada/legal agregada e redução anual vigente.
**Aceite:** três páginas e motores limitados implementados com testes e fontes oficiais consultadas em 2026-10-25; rotas `noindex` e fora do sitemap. A fase continua incompleta até ampliar cenários e obter revisão jurídica/contábil independente. O IRPF não é uma declaração completa e não cobre tributação mínima de altas rendas. Ver `LEGAL_RULES_STATUS.md`.

## Fase 5 — Qualidade e publicação (semana 12)
- [x] Auditoria automatizada WCAG A/AA nas páginas públicas, revisão visual em 390/768/1440 px e correções de contraste/overflow; páginas pré-renderizadas sem mídia externa pesada.
- [x] SEO básico, sitemap, robots, canonical configurável e metadados por página.
- [x] Impressão do resultado para salvar localmente em PDF, sem envio dos dados a serviço externo.
- [x] Testes E2E e regressão da homepage e das 14 calculadoras; validação/reset, PDF, acessibilidade axe, responsividade e sitemap/robots (10 testes E2E aprovados em 2026-10-25).
- [x] Consulta de fontes oficiais disponíveis para as Fases 3 e 4 e registro das referências em 2026-10-25.
- [ ] Revisão jurídica/contábil independente dos parâmetros legais, além da ampliação dos cenários e transições ainda fora do escopo.
- [ ] Deploy e monitoramento sem coleta desnecessária de dados — workflow para GitHub Pages preparado; habilitação, publicação e validação remotas pendentes.
**Aceite:** verificação técnica local concluída; a fase permanece incompleta até validar as regras legais após a revisão adiada e configurar/publicar em hospedagem com monitoramento.

## Regras de gestão
Não iniciar fase seguinte sem revisar a anterior. Separar funcionalidade concluída de regra legal validada. Mudanças de escopo devem atualizar este roadmap.

## Revisão de dezembro de 2026

A rodada ampliou as oito calculadoras legais: FGTS com acordo e base de 13º, 13º com remuneração variável, férias com dobra por gozo fora do prazo, seguro-desemprego com salários disponíveis e vigência no formulário, horas extras por valor-hora, salário líquido com pensão retida, rescisão com períodos sujeitos à dobra e IRPF anual com comparação de deduções. Os módulos continuam com escopo limitado. Consulte a seção **Entrega dos itens 5 a 12 do plano de revisão** em [LEGAL_RULES_STATUS.md](LEGAL_RULES_STATUS.md) para ver pendências por módulo, revisão independente e condições para indexação.
