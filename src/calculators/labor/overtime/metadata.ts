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
      'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm',
      'https://www.planalto.gov.br/ccivil_03/decreto-lei/del5452.htm',
    ],
    consultedAt: null,
    verificationStatus: 'pending' as const,
    limitations: [
      'O acesso às páginas oficiais não estava disponível no ambiente durante a implementação; revisar o texto legal e a vigência antes de publicação.',
      'A convenção coletiva, acordo individual, jornada, divisor, adicional noturno, reflexos e regimes especiais podem alterar o cálculo.',
      'O módulo não aplica um adicional legal presumido: o percentual é informado pela pessoa usuária e requer conferência da norma aplicável.',
    ],
  },
};
