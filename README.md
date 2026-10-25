# MathApp

Portal brasileiro de calculadoras informativas, com foco em clareza, acessibilidade e resultados auditáveis.

## Requisitos
Node.js 20.9 ou superior e npm.

## Desenvolvimento

```bash
npm install
npm run dev
```

Abra http://localhost:3000. Verificações locais: `npm run lint`, `npm run typecheck`, `npm test` e `npm run build`. Testes E2E Playwright: `npm run test:e2e` (requer navegador instalado).

A homepage apresenta a fundação visual e o catálogo planejado; calculadoras serão implementadas nas fases seguintes. Resultados serão simulações informativas, conforme `docs/BUSINESS_RULES.md`.

## Interface e componentes
A configuração de componentes segue o formato shadcn/ui em `components.json`, usa aliases `@/components/ui` e `@/lib/utils` e a biblioteca de ícones Lucide. A inicialização assistida do CLI pode ser refeita com `npx shadcn@latest init` quando `ui.shadcn.com` estiver acessível.

## Calculadoras do MVP
As seis calculadoras da Fase 2 estão disponíveis em Utilidades (porcentagem e diferença entre datas), Financeiro (juros compostos, financiamento SAC/Price e projeção bruta de investimentos) e Veículos (comparação gasolina/etanol). Confira em cada tela as unidades, memória, premissas e limitações. Projeções financeiras são estimativas e não incluem automaticamente taxas, impostos ou inflação.

## Fase trabalhista
Os motores aritméticos iniciais estão em `src/calculators/labor/`. Ainda não são calculadoras legais publicáveis: fontes governamentais não puderam ser acessadas para verificar textos e tabelas vigentes. Consulte [`docs/LEGAL_RULES_STATUS.md`](docs/LEGAL_RULES_STATUS.md) antes de usar ou expor esses módulos.

## Fase avançada
Os módulos iniciais de rescisão e seguro-desemprego também estão em formato genérico e parametrizado. Eles não definem direitos, elegibilidade ou tabelas legais. O IR anual será mantido distinto do cálculo mensal de IRRF. Nenhum módulo trabalhista ou tributário da Fase 3/4 deve ser exposto como cálculo legal antes da verificação das fontes oficiais e revisão especializada; consulte [`docs/LEGAL_RULES_STATUS.md`](docs/LEGAL_RULES_STATUS.md).

## SEO, PDF e implantação
O site gera `sitemap.xml` e `robots.txt`. Configure `NEXT_PUBLIC_SITE_URL` com o domínio canônico ao implantar; localmente usa `localhost`, e no Vercel usa `VERCEL_URL` como fallback. Nas páginas de resultado, “Imprimir ou salvar em PDF” abre a impressão do navegador; escolha “Salvar como PDF” para manter o arquivo local. Nenhum resultado é enviado a um serviço externo.

A homepage e as seis páginas públicas passaram pela auditoria automatizada WCAG A/AA usada no projeto. A impressão para PDF foi verificada no navegador. A implantação e a revisão jurídica das fases 3–4 continuam pendentes; veja o roadmap e o estado das fontes oficiais.
