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

A homepage apresenta o catálogo das 14 calculadoras implementadas nas Fases 2–4. Resultados são simulações informativas, conforme `docs/BUSINESS_RULES.md` e as limitações descritas em cada página.

## Interface e componentes
A configuração de componentes segue o formato shadcn/ui em `components.json`, usa aliases `@/components/ui` e `@/lib/utils` e a biblioteca de ícones Lucide. A inicialização assistida do CLI pode ser refeita com `npx shadcn@latest init` quando `ui.shadcn.com` estiver acessível.

## Calculadoras do MVP
As seis calculadoras da Fase 2 estão disponíveis em Utilidades (porcentagem e diferença entre datas), Financeiro (juros compostos, financiamento SAC/Price e projeção bruta de investimentos) e Veículos (comparação gasolina/etanol). Confira em cada tela as unidades, memória, premissas e limitações. Projeções financeiras são estimativas e não incluem automaticamente taxas, impostos ou inflação.

## Fase trabalhista
As cinco calculadoras da Fase 3 têm páginas em `/trabalhista/` e motores de escopo limitado em `src/calculators/labor/`. Regras consultadas e versionadas ficam em `src/rules/br/labor/2026.ts`. As páginas estão `noindex` e fora do sitemap até revisão jurídica/contábil independente. Cada tela informa as hipóteses e situações que não calcula. Consulte [`docs/LEGAL_RULES_STATUS.md`](docs/LEGAL_RULES_STATUS.md) antes de interpretar resultados.

## Fase avançada
As três calculadoras da Fase 4 têm páginas e regras oficiais versionadas em escopo limitado: rescisão para uma situação específica, seguro-desemprego formal com parâmetros de 2026, e estimativa anual do IRPF 2026 (exercício 2027). O IR anual é distinto do cálculo mensal de IRRF. As rotas seguem `noindex` e fora do sitemap até revisão especializada e cobertura das lacunas; consulte [`docs/LEGAL_RULES_STATUS.md`](docs/LEGAL_RULES_STATUS.md).

## SEO, PDF e implantação
O site gera `sitemap.xml` e `robots.txt`. Configure `NEXT_PUBLIC_SITE_URL` com a URL canônica completa ao implantar; localmente usa `localhost`, e no Vercel usa `VERCEL_URL` como fallback. No build do GitHub Pages a URL padrão é `https://wsoubar.github.io/mathapp/`. Nas páginas de resultado, “Imprimir ou salvar em PDF” abre a impressão do navegador; escolha “Salvar como PDF” para manter o arquivo local. Nenhum resultado é enviado a um serviço externo.

A homepage e as páginas das Fases 2–4 são verificadas por auditoria automatizada WCAG A/AA. A impressão para PDF foi verificada no navegador. Deploy e revisão jurídica independente continuam pendentes; veja o roadmap e o estado das fontes oficiais.

## GitHub Pages

O workflow `.github/workflows/pages.yml` gera a exportação estática com `GITHUB_PAGES=true` e publica a pasta `out` no GitHub Pages a cada push na `main` ou execução manual. No repositório, configure **Settings → Pages → Build and deployment → Source: GitHub Actions**. O repositório precisa ter acesso ao Pages conforme seu plano e visibilidade. A publicação só acontece após o workflow ser enviado e executado no GitHub.

Para validar localmente o mesmo build:

```bash
GITHUB_PAGES=true npm run build
GITHUB_PAGES=true npm run test:e2e
```

O Playwright inicia um servidor local de teste em `http://127.0.0.1:3000/mathapp/`. A exportação estática não oferece recursos que exigem servidor Next.js; alterações de conteúdo exigem novo build e publicação.
