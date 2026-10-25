# Diretriz de design visual — MathApp

## Referência e fidelidade
Este documento traduz a **referência visual do item 3 da conversa**: dashboard de calculadoras com aparência fintech/SaaS, **azul e branco**, busca central, navegação por categorias e cards organizados. A imagem original **não está anexada a este pacote**; portanto não é possível garantir reprodução pixel a pixel. Se for necessária fidelidade exata, salvar a imagem original em `docs/references/home-reference.png` e solicitar ao Codex que a examine antes de alterar o layout.

## Identidade visual obrigatória
- Estilo: profissional, limpo, contemporâneo, confiável; evitar visual infantil, gradientes chamativos ou excesso de efeitos.
- Paleta inicial sugerida (tokens ajustáveis mediante comparação com referência): `primary #2563EB`, `primary-dark #1D4ED8`, `background #F8FAFC`, `surface #FFFFFF`, `text #0F172A`, `muted #64748B`, `border #E2E8F0`, `success #15803D`, `error #B91C1C`.
- Fonte: Inter ou alternativa sans-serif legível, com fallback de sistema.
- Espaçamento: escala consistente de 4/8 px; largura máxima de conteúdo ~1200 px.
- Bordas: cards com raio de 12–16 px, contorno sutil e sombra leve; foco visível.
- Ícones: uma biblioteca consistente, como lucide-react; não misturar estilos.

## Página inicial — hierarquia
1. **Header:** logo MathApp, links de categorias e ação de alternar tema, sem excesso de navegação.
2. **Hero:** título claro (ex.: “Calcule com clareza”), subtítulo objetivo e **campo de busca em destaque**.
3. **Categorias:** Trabalhista, Financeiro, Veículos e Utilidades, com navegação fácil.
4. **Grade de cards:** título da calculadora, descrição curta, ícone, categoria e CTA “Calcular”; três colunas no desktop, duas em tablet e uma no celular quando houver espaço.
5. **Rodapé:** aviso de simulação, metodologia, fontes e links úteis.

## Página de calculadora
- Breadcrumb + H1 + explicação curta.
- Desktop: formulário e resultado em áreas visualmente distintas (lado a lado quando viável); mobile: empilhados.
- Botão primário “Calcular”, ação secundária “Limpar”.
- Resultado com valor em destaque, unidade, breakdown, premissas e memória de cálculo expandível.
- Estados: vazio, carregando (se necessário), inválido, calculado e erro.
- Tabelas e gráficos devem ser legíveis no celular e acessíveis sem depender de cor.

## Responsividade e acessibilidade
- Mobile-first; evitar rolagem horizontal em telas pequenas.
- Contraste WCAG AA, labels explícitos, teclado, foco, mensagens de erro associadas aos campos.
- Máscaras de moeda e percentual não podem impedir digitação ou uso por leitor de tela.
- Modo escuro deve preservar a mesma identidade visual, com tokens próprios; não inverter cores de modo automático.

## Regras de preservação visual para o Codex
1. Não substituir o design por templates genéricos sem autorização.
2. Centralizar tokens em CSS/Tailwind; não espalhar hexadecimais pelos componentes.
3. Reutilizar `SiteHeader`, `SearchBar`, `CategoryTabs`, `CalculatorCard`, `CalculatorLayout` e `ResultPanel` (nomes sugeridos).
4. Toda nova calculadora deve herdar o mesmo layout, tipografia, espaçamento e comportamento responsivo.
5. Mudanças em header, hero, grid, paleta e componentes compartilhados exigem comparação visual antes/depois.
6. Criar screenshots Playwright em viewport mobile (390 px), tablet (768 px) e desktop (1440 px) e inspecionar regressões.
7. Manter uma página de componentes/estados ou exemplos de UI para verificação consistente.

## Critério de aceite visual
O portal mantém aparência fintech azul/branco, busca proeminente, categorias claras, cards coerentes e resultados destacados; não apresenta overflow, textos cortados ou controles inacessíveis em mobile. Se a imagem de referência for fornecida, comparar e ajustar antes de considerar pronto.
