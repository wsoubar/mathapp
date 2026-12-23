/** Parâmetros oficiais conferidos em 2026-10-25. Não equivalem a revisão especializada. */
export const brazilLaborRules2026 = {
  version: 'BR-TRABALHISTA-2026.1',
  consultedAt: '2026-10-25',
  thirteenth: {
    version: 'BR-13-2026.2',
    consultedAt: '2026-12-22',
    validFrom: '1962-07-26',
    source: 'Lei 4.090/1962, art. 1º; Lei 4.749/1965; Decreto 10.854/2021, arts. 76 e 77',
    urls: [
      'https://www.planalto.gov.br/ccivil_03/leis/l4090.htm',
      'https://www.planalto.gov.br/ccivil_03/leis/l4749.htm',
      'https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2021/decreto/d10854.htm#art77',
    ],
    fractionDaysToCountMonth: 15,
  },
  vacation: {
    version: 'BR-FERIAS-2026.2',
    consultedAt: '2026-12-22',
    validFrom: '1988-10-05',
    source: 'Constituição Federal, art. 7º, XVII; CLT, arts. 129-145; Súmula 81 do TST',
    urls: [
      'https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm',
      'https://www.planalto.gov.br/ccivil_03/decreto-lei/del5452compilado.htm',
    ],
    supplementarySourceUrl: 'https://www.tst.jus.br/documents/d/guest/livrointernet-12-pdf#page=29',
    absenceBands: [
      { max: 5, days: 30 },
      { max: 14, days: 24 },
      { max: 23, days: 18 },
      { max: 32, days: 12 },
    ],
    constitutionalThird: '0.3333333333333333333333333333',
    abonoMaximumFraction: 3,
  },
  overtime: {
    validFrom: '2017-11-11',
    source: 'CLT, art. 59, § 1º; Constituição Federal, art. 7º, XVI',
    urls: [
      'https://www.planalto.gov.br/ccivil_03/decreto-lei/del5452compilado.htm',
      'https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm',
      'https://www.gov.br/trabalho-e-emprego/pt-br/acesso-a-informacao/perguntas-frequentes/jornada-de-trabalho/de-que-forma-devera-ser',
    ],
    minimumPremiumPercent: '50',
    weeklyHoursTransition: {
      firstPhaseFrom: '2026-12-16',
      firstPhaseMaximum: 42,
      secondPhaseFrom: '2027-12-16',
      secondPhaseMaximum: 40,
    },
    limitations: 'Divisor e adicional acima do mínimo dependem da jornada e de acordo/convenção aplicável. EC 141/2026 prevê transição de jornada semanal; conferir a data de cálculo e a categoria antes de inferir divisor.',
  },
  fgts: {
    version: 'BR-FGTS-2026.2',
    consultedAt: '2026-12-22',
    validFrom: '1990-05-14',
    source: 'Lei 8.036/1990, arts. 15 e 18; CLT, art. 484-A; LC 150/2015, arts. 22 e 34',
    urls: [
      'https://www.planalto.gov.br/ccivil_03/leis/l8036compilada.htm',
      'https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp150.htm',
      'https://www.planalto.gov.br/ccivil_03/decreto-lei/del5452compilado.htm#art484a',
    ],
    ratesPercent: { general: '8', apprentice: '2', domestic: '8', domesticCompensationReserve: '3.2' },
    noCauseTerminationFinePercent: '40',
    mutualAgreementFinePercent: '20',
    limitations: 'A multa de 40% usa depósitos feitos durante o vínculo atualizados e acrescidos de juros. Para doméstico há recolhimento de reserva compensatória de 3,2% em regime próprio; não aplicar multa de 40% automaticamente.',
  },
} as const;

export const brazilPayrollRules2026 = {
  version: 'BR-FOLHA-2026.1',
  consultedAt: '2026-10-25',
  inss: {
    validFrom: '2026-01-01',
    validUntil: null,
    source: 'Portaria Interministerial MPS/MF 13/2026; tabela oficial do INSS',
    sourceUrl: 'https://www.gov.br/inss/pt-br/direitos-e-deveres/inscricao-e-contribuicao/tabela-de-contribuicao-mensal',
    ceiling: '8475.55',
    brackets: [
      { upperLimit: '1621.00', ratePercent: '7.5' },
      { upperLimit: '2902.84', ratePercent: '9' },
      { upperLimit: '4354.27', ratePercent: '12' },
      { upperLimit: '8475.55', ratePercent: '14' },
    ],
  },
  irrf: {
    validFrom: '2026-01-01',
    validUntil: null,
    source: 'Receita Federal — Tributação de 2026; Leis 15.191/2025 e 15.270/2025',
    sourceUrl: 'https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda/tabelas/2026',
    brackets: [
      { upperLimit: '2428.80', ratePercent: '0', deduction: '0' },
      { upperLimit: '2826.65', ratePercent: '7.5', deduction: '182.16' },
      { upperLimit: '3751.05', ratePercent: '15', deduction: '394.16' },
      { upperLimit: '4664.68', ratePercent: '22.5', deduction: '675.49' },
      { upperLimit: null, ratePercent: '27.5', deduction: '908.73' },
    ],
    dependentDeduction: '189.59',
    simplifiedDeduction: '607.20',
    reduction: { fullThroughIncome: '5000', fullReductionCap: '312.89', phaseoutFromIncome: '5000', zeroAtIncome: '7350', intercept: '978.62', multiplier: '0.133145' },
  },
} as const;
