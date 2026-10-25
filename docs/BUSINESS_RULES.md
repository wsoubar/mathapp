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

## Fontes e atualização
Para qualquer regra legal, registrar em arquivo versionado:
```text
id; jurisdição; assunto; início/fim de vigência;
fonte oficial (URL e identificação normativa); data de consulta;
responsável pela revisão; cenários de teste; limitações.
```
Fontes a verificar conforme o tema: Receita Federal, Ministério do Trabalho e Emprego, Caixa/FGTS, eSocial, legislação federal e convenções aplicáveis. **Não há tabelas numéricas oficiais incorporadas neste documento**: consultar e validar as vigentes antes de codificar.

## Critérios de aceite
Testes normais, fronteiras, datas de transição e regressão; revisão independente de cálculos legais; mensagem de erro clara; nenhum dado sensível armazenado por padrão.
