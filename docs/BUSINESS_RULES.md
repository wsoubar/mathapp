# Regras de negócio — MathApp

## Política geral
O MathApp fornece simulações informativas; não substituir cálculo oficial, contador ou orientação jurídica. Nunca apresentar estimativa como valor garantido. Cada resultado deve informar entradas, unidades, fórmula/método, etapas, arredondamentos, hipóteses, alertas e data/versão da regra.

## Precisão e validação
- Valores monetários: decimal.js; definir casas decimais e política de arredondamento **por rubrica**. Não arredondar prematuramente resultados intermediários.
- Taxas: especificar percentual, periodicidade (mensal/anual), se efetiva ou nominal, e convenção de conversão.
- Datas: calendário civil, ano bissexto, extremos inclusivos/exclusivos explicitados e ausência de erro de fuso.
- Entradas: validar intervalos, valores finitos, campos obrigatórios e cenários impossíveis com Zod.
- Resultado: incluir memória de cálculo e premissas; casos não suportados devem gerar aviso claro, nunca chute.

## MVP — escopo funcional
1. **Porcentagem:** X% de Y; aumento/desconto; variação percentual; evitar divisão por zero.
2. **Diferença entre datas:** dias corridos; opcional dias úteis somente com calendário/feriados definidos; política de inclusão explícita.
3. **Juros compostos:** capital inicial, taxa e períodos; fórmula para aporte único `M = C × (1 + i)^n`; aportes recorrentes requerem convenção específica.
4. **Gasolina x etanol:** comparar custo por km com preço e consumo informados; regra fixa de 70% é apenas aproximação e não deve substituir consumo real.
5. **Financiamento:** SAC e Price; entrada, principal, prazo, juros e parcelas; distinguir CET, seguros, tarifas e tributos não informados.
6. **Rendimento de investimentos:** rendimento bruto e líquido somente quando tipo, incidência tributária e taxas estiverem definidos; não prometer retorno futuro.

## Trabalhistas e tributárias
- **13º:** avos, adiantamento, remuneração de referência, faltas e incidências quando aplicáveis.
- **Férias/abono:** período aquisitivo/concessivo, dias, terço constitucional, venda de dias, descontos e situações especiais.
- **Salário líquido:** competência, base de INSS, IRRF, deduções, descontos opcionais e regras vigentes.
- **Horas extras:** jornada, divisor, adicionais, reflexos e premissas da convenção/acordo aplicável.
- **FGTS/multa:** depósitos estimados, bases e modalidade de desligamento; distinguir saldo real de estimativa.
- **Rescisão CLT:** modalidade, datas, aviso-prévio, férias, 13º, saldos, descontos e exceções. Reutilizar módulos anteriores.
- **Seguro-desemprego:** elegibilidade e valor estimado separados; não afirmar concessão.
- **Imposto de Renda:** estimativa anual PF; ano-calendário e exercício; deduções, rendimentos e situações contempladas; não confundir com IRRF mensal.

### Escopo implementado da Fase 3

Consulta de fontes oficiais registrada em 2026-10-25; isso não constitui revisão jurídica/contábil independente. Os parâmetros carregados estão em `src/rules/br/labor/2026.ts` e as limitações detalhadas em [`LEGAL_RULES_STATUS.md`](LEGAL_RULES_STATUS.md).

- **13º:** conta avos por data de admissão e critério de pelo menos 15 dias no mês. Para vínculo contínuo e ativo até dezembro, estima parcelas fixas e variáveis, saldo bruto após adiantamento informado e diferença de revisão em janeiro. Desligamento, afastamentos e descontos ficam fora do escopo.
- **Férias/abono:** usa as faixas de dias por faltas injustificadas previstas na CLT e limita abono a 1/3. Restrito a período completo e remuneração mensal fixa; afastamentos e demais exceções não são inferidos.
- **Salário líquido:** versão `BR-FOLHA-2026.1`, limitada às competências de 2026 e a uma remuneração mensal de empregado, doméstico ou avulso. Usa tabelas versionadas de INSS/IRRF, compara deduções informadas com desconto simplificado e aplica a redução de IRRF de 2026. Não cobre múltiplos vínculos nem outras situações especiais.
- **Horas extras:** valida o piso de adicional de 50%; divisor e adicional superior precisam ser informados conforme jornada e norma aplicáveis. A transição semanal da EC 141/2026 está documentada, mas não é usada para inferir divisor.
- **FGTS:** estima o depósito por categoria, com entradas separadas para remuneração mensal e parcela do 13º sujeita à incidência na competência. Estima multa de 40% na dispensa sem justa causa e de 20% na extinção por acordo do art. 484-A da CLT, usando a base para fins rescisórios informada. Para trabalho doméstico, apresenta a reserva compensatória mensal de 3,2% e não aplica a multa do regime geral. A ferramenta não classifica rubricas nem calcula o valor disponível para saque.

As páginas trabalhistas estão marcadas `noindex`, não entram no sitemap e ainda dependem de revisão independente antes de serem publicadas/indexadas como calculadoras legais.

## Fontes e atualização
Para qualquer regra legal, registrar em arquivo versionado:
```text
id; jurisdição; assunto; início/fim de vigência;
fonte oficial (URL e identificação normativa); data de consulta;
responsável pela revisão; cenários de teste; limitações.
```
Fontes a verificar conforme o tema: Receita Federal, Ministério do Trabalho e Emprego, Caixa/FGTS, eSocial, legislação federal e convenções aplicáveis. As tabelas incorporadas devem ter vigência, URL oficial e data de consulta no módulo de regras; consultar novamente antes de atualizar uma versão ou estender o período coberto.

## Critérios de aceite
Testes normais, fronteiras, datas de transição e regressão; revisão independente de cálculos legais; mensagem de erro clara; nenhum dado sensível armazenado por padrão.
