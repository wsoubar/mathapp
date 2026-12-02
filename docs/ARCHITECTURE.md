# Arquitetura — MathApp

## Objetivo e princípios
Portal de calculadoras brasileiro, com páginas independentes indexáveis, motor de cálculo testável e sem persistência de dados pessoais no MVP. Preferir monólito modular a microsserviços.

## Stack
Next.js App Router, TypeScript strict, React, Tailwind CSS, shadcn/ui, React Hook Form, Zod, decimal.js, date-fns, Recharts, Vitest e Playwright. Deploy alvo: GitHub Pages por exportação estática do Next.js; a execução local mantém a configuração padrão do Next.js. Revisar compatibilidade das versões antes de instalar.

## Estrutura-alvo
```text
mathapp/
├── AGENTS.md
├── README.md
├── docs/
│   ├── ARCHITECTURE.md
│   ├── ROADMAP.md
│   ├── BUSINESS_RULES.md
│   └── VISUAL_DESIGN.md
├── src/
│   ├── app/
│   │   ├── page.tsx
│   │   ├── trabalhista/
│   │   ├── financeiro/
│   │   ├── veiculos/
│   │   └── utilidades/
│   ├── components/
│   │   ├── calculator/
│   │   ├── forms/
│   │   ├── results/
│   │   └── ui/
│   ├── calculators/
│   │   ├── percentage/
│   │   ├── date-difference/
│   │   ├── compound-interest/
│   │   ├── financing/
│   │   ├── investments/
│   │   ├── fuel/
│   │   └── labor/
│   │       ├── salary/
│   │       ├── vacation/
│   │       ├── thirteenth/
│   │       ├── overtime/
│   │       ├── fgts/
│   │       ├── severance/
│   │       └── unemployment/
│   ├── rules/br/
│   │   ├── inss/
│   │   ├── irrf/
│   │   └── labor/2026.ts
│   └── lib/
│       ├── money.ts
│       └── dates.ts
├── tests/
└── package.json
```
Diretórios são estrutura-alvo. A Fase 3 mantém as regras consultadas/versionadas em `src/rules/br/labor/2026.ts`; tabelas do INSS e IRRF de 2026 estão no mesmo módulo até uma futura divisão por domínio. IR anual usa `src/calculators/income-tax/` na fase 4.

## Contrato recomendado por calculadora
- `schema.ts` ou `legal-schema.ts`: validação Zod; `types.ts`: contratos; `calculate.ts`: função pura; `calculate.test.ts`: casos; `metadata.ts`: título, descrição, categoria e slug; `components/`: UI específica quando necessária.
- Entrada validada -> motor puro -> resultado tipado com total, parcelas, etapas da memória, premissas, alertas e versão das regras.
- Interface apenas coleta, valida e apresenta; não contém fórmulas de negócio.

## Decisões técnicas
- Usar decimal.js e regras explícitas de arredondamento; formatar moeda só na apresentação.
- Tratar datas como datas civis e definir inclusão/exclusão de extremos por cálculo.
- Separar parâmetros legais em arquivos versionados com vigência, fonte e data de revisão.
- Não confundir consulta de fonte oficial com revisão jurídica. Calculadoras trabalhistas limitadas carregam versão da regra, memória, hipóteses e avisos; rotas legais ficam `noindex` até revisão independente.
- No GitHub Pages, publicar sob `/mathapp/`; links, sitemap, robots e metadados devem preservar esse prefixo. Recursos que exigem servidor Next.js não estão disponíveis nesse destino.
- URLs estáveis: `/trabalhista/...`, `/financeiro/...`, `/veiculos/...`, `/utilidades/...`.
- SEO: metadados individuais, sitemap, robots, headings semânticos e conteúdo útil; evitar indexar páginas vazias.
- Não salvar valores inseridos pelo usuário em logs, analytics ou armazenamento remoto por padrão.
- Testar com Vitest (regras), Playwright (fluxos), lint, typecheck e build em CI.

## Evolução
Banco, contas, histórico e APIs somente se houver requisito real. Qualquer mudança arquitetural deve ser documentada e aprovada antes da implementação.
