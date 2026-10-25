# MathApp

Portal brasileiro de calculadoras informativas, com foco em clareza, acessibilidade e resultados auditáveis.

## Requisitos
Node.js 20.9 ou superior e npm.

## Desenvolvimento

```bash
npm install
npm run dev
```

Abra http://localhost:3000. Verificações locais: `npm run lint`, `npm run typecheck`, `npm test` e `npm run build`. Testes E2E Playwright: `npm run test:e2e` (instale o navegador com `npx playwright install chromium` quando necessário).

A homepage apresenta a fundação visual e o catálogo planejado; calculadoras serão implementadas nas fases seguintes. Resultados serão simulações informativas, conforme `docs/BUSINESS_RULES.md`.

## Interface e componentes
A configuração de componentes segue o formato shadcn/ui em `components.json`, usa aliases `@/components/ui` e `@/lib/utils` e a biblioteca de ícones Lucide. A inicialização assistida do CLI pode ser refeita com `npx shadcn@latest init` quando `ui.shadcn.com` estiver acessível.

## Calculadoras do MVP
As seis calculadoras da Fase 2 estão disponíveis em Utilidades (porcentagem e diferença entre datas), Financeiro (juros compostos, financiamento SAC/Price e projeção bruta de investimentos) e Veículos (comparação gasolina/etanol). Confira em cada tela as unidades, memória, premissas e limitações. Projeções financeiras são estimativas e não incluem automaticamente taxas, impostos ou inflação.

## Fase trabalhista
As cinco calculadoras da Fase 3 têm páginas em `/trabalhista/` e motores de escopo limitado em `src/calculators/labor/`. Regras consultadas e versionadas ficam em `src/rules/br/labor/2026.ts`. As páginas estão `noindex` e fora do sitemap até revisão jurídica/contábil independente. Cada tela informa as hipóteses e situações que não calcula. Consulte [`docs/LEGAL_RULES_STATUS.md`](docs/LEGAL_RULES_STATUS.md) antes de interpretar resultados.

## Fase avançada
Os módulos da Fase 4 (rescisão, seguro-desemprego e IR anual) permanecem genéricos e parametrizados; não definem direitos, elegibilidade ou tabelas legais. O IR anual é distinto do cálculo mensal de IRRF. Fontes consultadas não substituem a revisão especializada exigida antes da publicação/indexação de calculadoras legais; consulte [`docs/LEGAL_RULES_STATUS.md`](docs/LEGAL_RULES_STATUS.md).

## SEO, PDF e implantação
O site gera `sitemap.xml` e `robots.txt`. Configure `NEXT_PUBLIC_SITE_URL` com o domínio canônico ao implantar; localmente usa `localhost`, e no Vercel usa `VERCEL_URL` como fallback. Nas páginas de resultado, “Imprimir ou salvar em PDF” abre a impressão do navegador; escolha “Salvar como PDF” para manter o arquivo local. Nenhum resultado é enviado a um serviço externo.

A homepage, as seis páginas do MVP e as cinco páginas trabalhistas passaram pela auditoria automatizada WCAG A/AA. A impressão para PDF foi verificada no navegador. Deploy e revisão jurídica independente continuam pendentes; veja o roadmap e o estado das fontes oficiais.
