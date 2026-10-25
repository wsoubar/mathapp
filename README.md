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
