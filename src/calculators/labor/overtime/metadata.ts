export const overtimeMetadata = {
  title: 'Horas extras',
  description: 'Estimativa informativa com remuneração, horas extras e adicional informados pela pessoa usuária.',
  category: 'Trabalhista',
  slug: '/trabalhista/horas-extras',
  legalRule: {
    jurisdiction: 'Brasil',
    subject: 'Adicional mínimo de serviço extraordinário e remuneração da hora extra',
    effectiveFrom: '1988-10-05',
    effectiveUntil: null,
    source: 'Constituição Federal de 1988, art. 7º, XVI; Consolidação das Leis do Trabalho, art. 59, § 1º',
    officialUrls: [
      'https://www.planalto.gov.br/ccivil_03/decreto-lei/del5452compilado.htm',
      'https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm',
    ],
    consultedAt: '2026-10-25',
    verificationStatus: 'source-checked-implementation-limited' as const,
    limitations: [
      'Divisor, adicional acima do mínimo, acordo coletivo, adicional noturno, reflexos e regimes especiais não são inferidos.',
      'A EC 141/2026 prevê redução progressiva da jornada semanal normal; o divisor deve ser conferido para a data e categoria aplicáveis.',
    ],
  },
};
