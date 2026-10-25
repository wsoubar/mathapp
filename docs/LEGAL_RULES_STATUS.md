# Estado de validação das regras trabalhistas

Atualizado em 2026-10-25. Este arquivo registra limitações da implementação da Fase 3; não substitui revisão jurídica ou contábil.

## Acesso às fontes oficiais

Durante a implementação, a política de rede retornou `403 Domain forbidden` para sites oficiais do Governo Federal. Foi salvo um rascunho de configuração de rede com `gov.br`, `*.gov.br`, `planalto.gov.br` e `caixa.gov.br`. A alteração exige revisão/publicação nas configurações do ambiente para ser aplicada. As fontes listadas abaixo são referências candidatas, ainda não conferidas contra o texto vigente.

## Módulos e estado

| Módulo | Implementação disponível | Validação e limites |
| --- | --- | --- |
| 13º salário | Aritmética proporcional a partes e divisor explicitamente informados; subtrai adiantamento informado. | Não determina elegibilidade, avos, incidências ou descontos. Fontes candidatas: Lei 4.090/1962 e Lei 4.749/1965 no Planalto; consulta bloqueada. |
| Férias e abono | Estimativa bruta com remuneração diária, dias de férias, dias de abono e percentual adicional explicitamente informados. | Não determina período aquisitivo, direito, limites, divisores ou rubricas legais. CLT e Constituição ainda precisam de conferência oficial. |
| Salário líquido | Cálculo genérico de tabelas progressivas informadas para INSS e IRRF, incluindo metadados de vigência e fonte fornecidos na entrada. | Nenhuma tabela oficial atual está embutida ou validada. Limitações especiais estão nos avisos do resultado. |
| Horas extras | Aritmética com remuneração, divisor, horas e percentual adicional informados. | Não assume adicional universal nem calcula reflexos. Constituição art. 7º, XVI, e CLT art. 59, § 1º citados como candidatos, pendentes de conferência. |
| FGTS | Estimativa mensal com base e alíquota informadas, mais identificação de fonte/vigência. | Nenhuma taxa legal embutida; não estima saldo acumulado nem multa rescisória. Fontes oficiais da Caixa/Governo pendentes. |

Os módulos ainda não estão ligados a páginas públicas. Antes de expor resultados trabalhistas como estimativas legais: aplicar a alteração de rede, conferir fontes oficiais e vigências, criar tabelas versionadas, completar cenários de borda e obter revisão jurídica/contábil independente.

## Fase 4 em andamento

A pedido do usuário, os módulos avançados foram iniciados antes da conclusão da revisão legal da Fase 3. A implementação atual é genérica e não deve ser apresentada como cálculo legal brasileiro:

- **Rescisão:** totaliza rubricas de crédito e desconto fornecidas com origem e vigência; não determina parcelas ou elegibilidade.
- **Seguro-desemprego:** aplica faixas, piso, teto e quantidade de parcelas fornecidos, mas não verifica elegibilidade nem inclui parâmetros legais brasileiros.
- **IR anual PF:** soma deduções e aplica faixas anuais fornecidas com metadados de fonte e vigência; não confunde o resultado com IRRF mensal e não embute regra/tabela legal.
- **Seguro-desemprego:** depende de faixas, piso, teto, parcelas e metadados fornecidos; não verifica elegibilidade e não contém tabela brasileira.
- **IR anual PF:** será separado do IRRF mensal e depende de parâmetros anuais e fontes fornecidas; nenhum limite, dedução ou faixa será presumido.

Nenhum destes módulos está ligado a uma página pública. O aceite da Fase 4 depende de acesso e conferência das fontes oficiais, regras de vigência, testes por competência e revisão especializada, além de delimitar exclusões e situações não suportadas.
